import { Elysia } from 'elysia'
import {
  ComputerVisionErrorSchema,
  ImageUrlSchema,
  OcrLineSchema,
  OcrRegionSchema,
  OcrResultSchema,
  OcrWordSchema,
} from '../../components/schemas'
import { OcrModel } from './model'

export const ocr = new Elysia()
  .model({
    ComputerVisionError: ComputerVisionErrorSchema,
    ImageUrl: ImageUrlSchema,
    OcrLine: OcrLineSchema,
    OcrRegion: OcrRegionSchema,
    OcrResult: OcrResultSchema,
    OcrWord: OcrWordSchema,
  })
  .post('/ocr', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: OcrModel.RecognizePrintedTextQuery,
    body: 'ImageUrl',
    response: { 200: 'OcrResult', default: 'ComputerVisionError' },
    detail: {
      tags: [],
      description:
        'Optical Character Recognition (OCR) detects text in an image and extracts the recognized characters into a machine-usable character stream.\r\nUpon success, the OCR results will be returned.\r\nUpon failure, the error code together with an error message will be returned. The error code can be one of InvalidImageUrl, InvalidImageFormat, InvalidImageSize, NotSupportedImage, NotSupportedLanguage, or InternalServerError.',
      operationId: 'RecognizePrintedText',
    },
  })
