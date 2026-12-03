import { Elysia, t } from 'elysia'
import {
  BaseErrorSchema,
  ErrorAPIKEYEMPTYSchema,
  ErrorAPIKEYMISMATCHSchema,
  ErrorAPIKEYNOTFOUNDSchema,
  ErrorSPECFILEEMPTYSchema,
  ErrorSPECIDDUPLICATESchema,
  ErrorSPECIDINVALIDSchema,
  ErrorSPECINVALIDSchema,
  ErrorSPECINVALIDSCHEMASchema,
  ErrorSPECNOTFOUNDSchema,
  ErrorSPECTIMEOUTSchema,
  ErrorSPECVERSIONNOTFOUNDSchema,
  ErrorVERSIONEMPTYSchema,
  ErrorVERSIONNOTFOUNDSchema,
} from '../../components/schemas'
import { ApiSpecificationModel } from './model'

export const apiSpecification = new Elysia()
  .model({
    BaseError: BaseErrorSchema,
    ErrorAPIKEYEMPTY: ErrorAPIKEYEMPTYSchema,
    ErrorAPIKEYMISMATCH: ErrorAPIKEYMISMATCHSchema,
    ErrorAPIKEYNOTFOUND: ErrorAPIKEYNOTFOUNDSchema,
    ErrorSPECFILEEMPTY: ErrorSPECFILEEMPTYSchema,
    ErrorSPECIDDUPLICATE: ErrorSPECIDDUPLICATESchema,
    ErrorSPECIDINVALID: ErrorSPECIDINVALIDSchema,
    ErrorSPECINVALID: ErrorSPECINVALIDSchema,
    ErrorSPECINVALIDSCHEMA: ErrorSPECINVALIDSCHEMASchema,
    ErrorSPECNOTFOUND: ErrorSPECNOTFOUNDSchema,
    ErrorSPECTIMEOUT: ErrorSPECTIMEOUTSchema,
    ErrorSPECVERSIONNOTFOUND: ErrorSPECVERSIONNOTFOUNDSchema,
    ErrorVERSIONEMPTY: ErrorVERSIONEMPTYSchema,
    ErrorVERSIONNOTFOUND: ErrorVERSIONNOTFOUNDSchema,
  })
  .get('/api-specification', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiSpecificationModel.getAPISpecificationQuery,
    headers: ApiSpecificationModel.getAPISpecificationHeaders,
    response: {
      200: t.Void(),
      400: 'ErrorVERSIONEMPTY',
      401: ApiSpecificationModel.getAPISpecificationResponse401,
      403: ApiSpecificationModel.getAPISpecificationResponse403,
      404: 'ErrorVERSIONNOTFOUND',
    },
    detail: {
      tags: ['API Specification'],
      summary: 'Get metadata',
      description: 'Get API specification metadata.',
      operationId: 'getAPISpecification',
      security: [{ apiKey: [] }],
    },
  })
  .post('/api-specification', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiSpecificationModel.uploadAPISpecificationHeaders,
    body: ApiSpecificationModel.uploadAPISpecificationBody,
    response: {
      201: t.Void(),
      400: ApiSpecificationModel.uploadAPISpecificationResponse400,
      401: ApiSpecificationModel.uploadAPISpecificationResponse401,
      403: ApiSpecificationModel.uploadAPISpecificationResponse403,
      408: 'ErrorSPECTIMEOUT',
    },
    detail: {
      tags: ['API Specification'],
      summary: 'Upload specification',
      description:
        'Upload an API specification to ReadMe. Or, to use a newer solution see https://docs.readme.com/main/docs/rdme.',
      operationId: 'uploadAPISpecification',
      security: [{ apiKey: [] }],
    },
  })
  .put('/api-specification/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiSpecificationModel.updateAPISpecificationParams,
    body: ApiSpecificationModel.updateAPISpecificationBody,
    response: {
      200: t.Void(),
      400: ApiSpecificationModel.updateAPISpecificationResponse400,
      401: ApiSpecificationModel.updateAPISpecificationResponse401,
      403: ApiSpecificationModel.updateAPISpecificationResponse403,
      404: t.Void(),
      408: 'ErrorSPECTIMEOUT',
    },
    detail: {
      tags: ['API Specification'],
      summary: 'Update specification',
      description: 'Update an API specification in ReadMe.',
      operationId: 'updateAPISpecification',
      security: [{ apiKey: [] }],
    },
  })
  .delete('/api-specification/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiSpecificationModel.deleteAPISpecificationParams,
    response: {
      204: t.Void(),
      400: 'ErrorSPECIDINVALID',
      401: ApiSpecificationModel.deleteAPISpecificationResponse401,
      403: ApiSpecificationModel.deleteAPISpecificationResponse403,
      404: 'ErrorSPECNOTFOUND',
    },
    detail: {
      tags: ['API Specification'],
      summary: 'Delete specification',
      description: 'Delete an API specification in ReadMe.',
      operationId: 'deleteAPISpecification',
      security: [{ apiKey: [] }],
    },
  })
