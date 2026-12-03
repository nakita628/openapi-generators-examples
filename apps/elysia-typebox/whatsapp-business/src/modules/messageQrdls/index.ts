import { Elysia } from 'elysia'
import {
  CreateQrCodeRequestSchema,
  DeleteQrCodeResponseSchema,
  GraphAPIErrorSchema,
  QrCodeDetailsSchema,
  QrCodeListSchema,
  QrCodeResponseSchema,
  UpdateQrCodeRequestSchema,
} from '../../components/schemas'
import { MessageQrdlsModel } from './model'

export const messageQrdls = new Elysia()
  .model({
    CreateQrCodeRequest: CreateQrCodeRequestSchema,
    DeleteQrCodeResponse: DeleteQrCodeResponseSchema,
    GraphAPIError: GraphAPIErrorSchema,
    QrCodeDetails: QrCodeDetailsSchema,
    QrCodeList: QrCodeListSchema,
    QrCodeResponse: QrCodeResponseSchema,
    UpdateQrCodeRequest: UpdateQrCodeRequestSchema,
  })
  .get('/:Version/:Phone-Number-ID/message_qrdls', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: MessageQrdlsModel.listAllQrCodesParams,
    query: MessageQrdlsModel.listAllQrCodesQuery,
    headers: MessageQrdlsModel.listAllQrCodesHeaders,
    response: {
      200: 'QrCodeList',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['QR Code Collection'],
      summary: 'List All Message QR Codes',
      description:
        'Retrieve all message QR codes for a phone number, sorted by creation time (newest first).\nSupports field selection, filtering by code, cursor-based pagination, and QR image generation.\n',
      operationId: 'listAllQrCodes',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/:Version/:Phone-Number-ID/message_qrdls', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: MessageQrdlsModel.createOrUpdateQrCodeParams,
    headers: MessageQrdlsModel.createOrUpdateQrCodeHeaders,
    body: MessageQrdlsModel.createOrUpdateQrCodeBody,
    response: {
      200: 'QrCodeResponse',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['QR Code Collection'],
      summary: 'Create or Update Message QR Code',
      description:
        'Create a new QR code (without code parameter) or update existing QR code (with code parameter).\nSupports optional QR image generation in PNG or SVG format.\n',
      operationId: 'createOrUpdateQrCode',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/:Version/:Phone-Number-ID/message_qrdls/:QR-Code-ID', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: MessageQrdlsModel.getIndividualQrCodeParams,
    query: MessageQrdlsModel.getIndividualQrCodeQuery,
    headers: MessageQrdlsModel.getIndividualQrCodeHeaders,
    response: {
      200: 'QrCodeResponse',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['Individual QR Code'],
      summary: 'Get Individual Message QR Code',
      description:
        'Retrieve details for a specific QR code by its unique identifier.\nSupports field selection and QR image generation. Response returns QR code in data array for consistency.\n',
      operationId: 'getIndividualQrCode',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/:Version/:Phone-Number-ID/message_qrdls/:QR-Code-ID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MessageQrdlsModel.deleteIndividualQrCodeParams,
    headers: MessageQrdlsModel.deleteIndividualQrCodeHeaders,
    response: {
      200: 'DeleteQrCodeResponse',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['Individual QR Code'],
      summary: 'Delete Individual Message QR Code',
      description:
        'Permanently delete a specific QR code. Once deleted, the QR code and deep link become invalid.\nDeletion cannot be undone and affects any existing marketing materials using the QR code.\n',
      operationId: 'deleteIndividualQrCode',
      security: [{ bearerAuth: [] }],
    },
  })
