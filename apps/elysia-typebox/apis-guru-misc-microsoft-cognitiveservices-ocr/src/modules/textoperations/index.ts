import { Elysia } from 'elysia'
import {
  BoundingBoxSchema,
  ComputerVisionErrorSchema,
  LineSchema,
  OperationStatusSchema,
  TextOperationResultSchema,
  TextRecognitionResultSchema,
  WordSchema,
} from '../../components/schemas'
import { TextoperationsModel } from './model'

export const textoperations = new Elysia()
  .model({
    BoundingBox: BoundingBoxSchema,
    ComputerVisionError: ComputerVisionErrorSchema,
    Line: LineSchema,
    OperationStatus: OperationStatusSchema,
    TextOperationResult: TextOperationResultSchema,
    TextRecognitionResult: TextRecognitionResultSchema,
    Word: WordSchema,
  })
  .get('/textOperations/:operationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TextoperationsModel.GetTextOperationResultParams,
    response: { 200: 'TextOperationResult', default: 'ComputerVisionError' },
    detail: {
      tags: [],
      description:
        "This interface is used for getting text operation result. The URL to this interface should be retrieved from 'Operation-Location' field returned from Recognize Text interface.",
      operationId: 'GetTextOperationResult',
    },
  })
